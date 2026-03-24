import type { FormSchemaGetter } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { getPopupContainer } from '@vben/utils';

import { getDictOptions } from '#/utils/dict';
import { renderDict } from '#/utils/render';

/** 查询表单 */
export const querySchema: FormSchemaGetter = () => [
  {
    component: 'Input',
    fieldName: 'recipeId',
    label: '菜谱ID',
  },
  {
    component: 'Input',
    fieldName: 'tagId',
    label: '标签ID',
  },
  {
    component: 'Input',
    fieldName: 'sortOrder',
    label: '在该菜谱中的显示权重(越小越靠前)',
  },
];

/** 表格列配置 */
export const columns: VxeGridProps['columns'] = [
  { type: 'checkbox', width: 60 },
  {
    title: '主键ID',
    field: 'id',
  },
  {
    title: '菜谱ID',
    field: 'recipeId',
  },
  {
    title: '标签ID',
    field: 'tagId',
  },
  {
    title: '在该菜谱中的显示权重(越小越靠前)',
    field: 'sortOrder',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
    resizable: false,
    width: 'auto',
  },
];

/** 弹窗表单 */
export const modalSchema: FormSchemaGetter = () => [
  {
    label: '主键',
    fieldName: 'id',
    component: 'Input',
    dependencies: {
      show: () => false,
      triggerFields: [''],
    },
  },
  {
    label: '菜谱ID',
    fieldName: 'recipeId',
    component: 'Input',
    rules: 'required',
  },
  {
    label: '标签ID',
    fieldName: 'tagId',
    component: 'Input',
    rules: 'required',
  },
  {
    label: '在该菜谱中的显示权重(越小越靠前)',
    fieldName: 'sortOrder',
    component: 'Input',
  },
];
