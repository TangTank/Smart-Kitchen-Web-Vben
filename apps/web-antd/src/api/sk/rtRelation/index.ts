import type { RtRelationForm, RtRelationQuery, RtRelationVO } from './model';

import type { ID, IDS, PageResult } from '#/api/common';

import { commonExport } from '#/api/helper';
import { requestClient } from '#/api/request';

/**
 * 查询菜谱与标签关联列表
 * @param params
 * @returns 菜谱与标签关联列表
 */
export function rtRelationList(params?: RtRelationQuery) {
  return requestClient.get<PageResult<RtRelationVO>>('/sk/rtRelation/list', { params });
}

/**
 * 导出菜谱与标签关联列表
 * @param params
 * @returns 菜谱与标签关联列表
 */
export function rtRelationExport(params?: RtRelationQuery) {
  return commonExport('/sk/rtRelation/export', params ?? {});
}

/**
 * 查询菜谱与标签关联详情
 * @param id
 * @returns 菜谱与标签关联详情
 */
export function rtRelationInfo(id: ID) {
  return requestClient.get<RtRelationVO>(`/sk/rtRelation/${id}`);
}

/**
 * 新增菜谱与标签关联
 * @param data
 * @returns void
 */
export function rtRelationAdd(data: RtRelationForm) {
  return requestClient.postWithMsg<void>('/sk/rtRelation', data);
}

/**
 * 更新菜谱与标签关联
 * @param data
 * @returns void
 */
export function rtRelationUpdate(data: RtRelationForm) {
  return requestClient.putWithMsg<void>('/sk/rtRelation', data);
}

/**
 * 删除菜谱与标签关联
 * @param id
 * @returns void
 */
export function rtRelationRemove(id: ID | IDS) {
  return requestClient.deleteWithMsg<void>(`/sk/rtRelation/${id}`);
}
