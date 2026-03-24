import type { RecipeTagForm, RecipeTagQuery, RecipeTagVO } from './model';

import type { ID, IDS } from '#/api/common';

import { requestClient } from '#/api/request';

/**
 * 查询菜谱标签列表
 * @param params
 * @returns 菜谱标签列表
 */
export function recipeTagList(params?: RecipeTagQuery) {
  return requestClient.get<RecipeTagVO[]>('/sk/recipeTag/list', { params });
}

/**
 * 查询菜谱标签详情
 * @param tagId
 * @returns 菜谱标签详情
 */
export function recipeTagInfo(tagId: ID) {
  return requestClient.get<RecipeTagVO>(`/sk/recipeTag/${tagId}`);
}

/**
 * 新增菜谱标签
 * @param data
 * @returns void
 */
export function recipeTagAdd(data: RecipeTagForm) {
  return requestClient.postWithMsg<void>('/sk/recipeTag', data);
}

/**
 * 更新菜谱标签
 * @param data
 * @returns void
 */
export function recipeTagUpdate(data: RecipeTagForm) {
  return requestClient.putWithMsg<void>('/sk/recipeTag', data);
}

/**
 * 删除菜谱标签
 * @param tagId
 * @returns void
 */
export function recipeTagRemove(tagId: ID | IDS) {
  return requestClient.deleteWithMsg<void>(`/sk/recipeTag/${tagId}`);
}
